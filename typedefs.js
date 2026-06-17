const typeDefs = `#graphql
type Query{
    # GET APIs
    users:[User]
    todos:[Todo]
    user(id:Int!):User
    todo(id:Int!):Todo
}

type User{
    id:Int,
    name:String,
    email:String,
    todos:[Todo]
}

type Todo{
    id:Int,
    title:String,
    completed:Boolean,
    user:User
       
}

type Mutation{
    # CUD
    addTodo(todo:TodoInput,userId:Int!):Todo
    deleteTodo(id:Int):String
    updateTodo(id:Int!,todo:TodoInput!):Todo
    
}

input TodoInput{
    title:String!,
    completed:Boolean!,
}


`;

export default typeDefs;

//
