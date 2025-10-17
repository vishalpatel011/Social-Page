const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const knexConfig = require('./knexfile');
const knex = require('knex')(knexConfig.development);

const app = express();
const PORT = 4000;

//Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' })); // Increase limit for base64 images
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

//Function to calculate age from DOB
const calculateAge = (dobString) => {
    const today = new Date();
    const birthDate = new Date(dobString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if(m < 0  || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};


//API Routes

//GET All Users for DashBoard
app.get('/api/users', async (req, res) => {
    try {
        const users = await knex('users').select('*');

        const followers = await knex('follows')
        .select('followedId')
        .count('* as followerCount')
        .groupBy('followedId');

        const following = await knex('follows')
        .select('followerId')
        .count('* as followingCount')
        .groupBy('followerId'); 

        //Map Data Together
        const userWithStats = users.map(user => {
            const followerStat = followers.find(f => f.followedId === user.id);
            const followingStat = following.find(f => f.followerId === user.id);

            //calculate age
            const age = calculateAge(user.dateOfBirth);

            return {
                ...user,
                age: age,
                followers: followerStat ? parseInt(followerStat.followerCount) : 0,
                following: followingStat ? parseInt(followingStat.followingCount) : 0
            };
        });

        res.json(userWithStats);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }    
});

// GET list of IDs followed by a specific user (MUST come before /api/users/:id)
app.get('/api/users/:followerId/following-ids', async (req, res) => {
    try {
        const { followerId } = req.params;
        const following = await knex('follows')
            .where('followerId', followerId)
            .select('followedId');
            
        // Return an array of followed IDs: [2, 5, 8]
        res.json(following.map(f => f.followedId)); 
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch following list' });
    }
});

// GET single user by ID
app.get('/api/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Get user
        const user = await knex('users').where({ id }).first();
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Get follower count
        const followerCount = await knex('follows')
            .where('followedId', id)
            .count('* as count')
            .first();

        // Get following count
        const followingCount = await knex('follows')
            .where('followerId', id)
            .count('* as count')
            .first();

        // Calculate age
        const age = calculateAge(user.dateOfBirth);

        const userWithStats = {
            ...user,
            age: age,
            followers: followerCount ? parseInt(followerCount.count) : 0,
            following: followingCount ? parseInt(followingCount.count) : 0
        };

        res.json(userWithStats);
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

//POST create new user
app.post('/api/users', async (req, res) => {
    try {
        const { firstName, lastName, email, phone, dateOfBirth, photoUrl } = req.body;
        // ... (validation) ...

        // 1. Insert and get the ID (MySQL only returns the ID)
        const [newUserId] = await knex('users').insert({
            firstName,
            lastName,
            email,
            phone,
            dateOfBirth,
            photoUrl
        });

        // 2. Query the database to fetch the complete user object
        const [newUser] = await knex('users')
            .where({ id: newUserId })
            .select('*');

        // Check if the user was fetched (should be, barring errors)
        if (!newUser) {
             return res.status(500).json({ error: 'Failed to retrieve created user.' });
        }
        
        // 3. Send the full user object in the response
        res.status(201).json(newUser); 
    } catch (error) {
        if(error.code === 'ER_DUP_ENTRY'){ // MySQL error code for unique violation
            return res.status(409).json({error: 'Email already exists.'});
        }
        console.error(error);
        res.status(500).json({ error: 'Failed to Create User' });
    }
});

   //PUT/PATCH Update User
    app.put('/api/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Ensure id is not included in updates
        delete updates.id;

        // 1. Perform the Update (returns count of affected rows)
        const count = await knex('users')
            .where({ id })
            .update(updates);

        if(count === 0) {
            // Check if user existed but no fields were changed, or if user was not found
            // For now, assume not found if count is 0
            return res.status(404).json({ error: 'User not found' });
        }
        
        // 2. Fetch the newly updated user object
        const [updatedUser] = await knex('users')
            .where({ id })
            .select('*');

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found after update (internal error)' });
        }

        res.json(updatedUser);
    } catch (error) {
        console.error(error);
        // If updating the email causes a unique constraint error (ER_DUP_ENTRY)
        if (error.code === 'ER_DUP_ENTRY') {
             return res.status(409).json({ error: 'Email already exists.' });
        }
        res.status(500).json({ error: 'Failed to Update User' });
    }
    });

    //Delete User
    app.delete('/api/users/:id', async (req, res) => {
        try {
            const { id } = req.params;
            const count = await knex('users').where({ id }).del();

            if(count === 0) {
                return res.status(404).json({ error: 'User not found' });
            }

            res.status(204).send();
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Failed to Delete User' });
        }
    });

//Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


    //POST to Follow a User
    app.post('/api/users/:followedId/follow', async (req, res) => {
        try {
            const followedId = parseInt(req.params.followedId);
            const { followerId } = req.body;

            if(followedId === followerId) {
                return res.status(400).json({ error: 'User cannot follow themselves' });
            }

            // Check if the follow relationship already exists
            const existingFollow = await knex('follows')
                .where({ followerId, followedId })
                .first();

            if (existingFollow) {
                return res.status(409).json({ error: 'Already following this user' });
            }

            // Create the follow relationship
            await knex('follows').insert({ followerId, followedId });
            res.status(201).json({ message: 'Followed successfully' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Failed to Follow User' });
        }
    });

    //Delete to Unfollow a User
    app.delete('/api/users/:followedId/follow', async (req, res) => {
        try {
            const followedId = parseInt(req.params.followedId);
            const { followerId } = req.body;

            const count = await knex('follows')
                .where({ followerId, followedId })
                .del();

            if (count === 0) {
                return res.status(404).json({ error: 'Follow relationship not found' });
            }
            res.status(204).send();
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Failed to Unfollow User' });
        }   
    });
