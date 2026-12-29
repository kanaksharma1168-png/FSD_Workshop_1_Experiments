
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

const schema = buildSchema(`
    type Query {
        hello: String
        student: Student
    }

    type Student {
        id: Int
        name: String
        branch: String
    }
`);

const root = {
    hello: () => 'Welcome to GraphQL API!',
    student: () => ({
        id: 1,
        name: 'Kanak',
        branch: 'ELCE'
    })
};

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log('GraphQL server running at http://localhost:4000/graphql');
});
