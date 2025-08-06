'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

    // Get a userId from the users table to use as the author
    const [users] = await queryInterface.sequelize.query(
      'SELECT "userId" FROM users LIMIT 1'
    );
    await queryInterface.bulkInsert('blogs', [
      {
        blogId: uuidv4(),
        title: 'Getting Started with Node.js',
        slug: 'getting-started-with-nodejs',
        description: 'A comprehensive guide to getting started with Node.js development',
        content: 'Node.js is a JavaScript runtime built on Chrome\'s V8 JavaScript engine. In this article, we will explore the fundamentals of Node.js and how to build your first application...',
        blog_image: 'https://example.com/images/nodejs-guide.jpg',
        author: users[0] ? users[0].userId : uuidv4(),
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
    
    ], {});
   
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
