import { GraphQLList, GraphQLObjectType, GraphQLString, GraphQLID, GraphQLBoolean } from "graphql";

export const OnePostResponse =  new GraphQLObjectType({
            name:"Post",
            fields:{

                text:{type : GraphQLString},//required TODO
                    images:{
                        type:new GraphQLList(new GraphQLObjectType({
                        name: "image",
                        fields:{
                            secure_url: {type: GraphQLString},
                            public_id: { type: GraphQLString},
                        }
                    }))
                    },// required TODO
                    user:{type: GraphQLID},
                    likes:{type: new GraphQLList(GraphQLID)},
                    isDeleted:{type: GraphQLBoolean},
                    deletedBy:{type:GraphQLID},
                    createdAt: {type:GraphQLString},
                    updatedAt: {type:GraphQLString}
                    
            }, 
        });


export const AllPostResponse =  new GraphQLList(OnePostResponse);




