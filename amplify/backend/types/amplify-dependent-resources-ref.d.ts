export type AmplifyDependentResourcesAttributes = {
    "auth": {
        "XChangerProject": {
            "IdentityPoolId": "string",
            "IdentityPoolName": "string",
            "UserPoolId": "string",
            "UserPoolArn": "string",
            "UserPoolName": "string",
            "AppClientIDWeb": "string",
            "AppClientID": "string"
        }
    },
    "storage": {
        "s3xchangerprojectmvp": {
            "BucketName": "string",
            "Region": "string"
        }
    },
    "api": {
        "xchangerproject": {
            "GraphQLAPIKeyOutput": "string",
            "GraphQLAPIIdOutput": "string",
            "GraphQLAPIEndpointOutput": "string"
        }
    }
}