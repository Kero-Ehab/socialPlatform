
import express from 'express'

import {GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLInt, GraphQLList, GraphQLBoolean, GraphQLID, GraphQLNonNull } from "graphql"
import { createHandler } from 'graphql-http/lib/use/express'

const app = express()
const port = 3000





const schema = new GraphQLSchema({

    //select, rea, find
    query: new GraphQLObjectType({
        name: "QueryDemo", // string unique nospace required
        description: "short descrption", //string optional
        fields:{
            getUser:{
                type: GraphQLString,
                args:{id:{ type:new GraphQLNonNull(GraphQLID)}},
                resolve: (_,args)=>{
                    console.log({args})
                    return "done"
                }
            },
            
            
            
            
            
            
            
            
            
            //object
            // controller route login
            // service
            hello :{
                type: GraphQLString, // type of the return from resolve function 
                resolve:() =>{
                    return "hi"
                }
            },
            test:{
                type: GraphQLInt,
                resolve: ()=>{
                    return 10;
                },
            },
            testarr:{
                type: new GraphQLList(GraphQLInt),
                resolve:() =>{
                    return [20,30,40]
                }
            },
            testBool:{
                type: GraphQLBoolean,
                resolve:()=>{
                    return true;
                }
            },
            testObj:{
                type: new GraphQLObjectType({
                    name:"testObjectReturn",
                    fields:{
                        nmae:{type: GraphQLString},
                        age:{type: GraphQLInt},
                    }
                }),
                resolve: ()=>{
                    return {name: "ahmed", age:30}
                }
            },
        }
    })

})

app.all("/graphql", createHandler({schema}));






//app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))