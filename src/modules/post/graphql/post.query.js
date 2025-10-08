
// all query fields of posts 

import { GraphQLBoolean, GraphQLID, GraphQLInt, GraphQLList, GraphQLObjectType, GraphQLString } from "graphql";
import { allPosts } from "./post.graphql.service.js";
import { AllPostResponse } from "./types/post.types.response.js";



export const PostQuery = {
    // onePost:{
    //     type: GraphQLString,
    //     resolve:()=>{
    //         return "test"
    //     }
    // },
    allPosts:{
        type: AllPostResponse,
        resolve: ()=>{
            allPosts
        }
    },
}