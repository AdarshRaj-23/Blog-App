import conf from '../conf/conf.js';
import { Client, ID, Databases, Storage, Query, Permission, Role } from "appwrite";

export class Service{
    client = new Client();
    databases;
    bucket;
    
    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({title, slug, content, featuredImage, status, userId, userid}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userid: userid ?? userId,
                }
            )
        } catch (error) {
            console.log("Appwrite serive :: createPost :: error", error);
        }
    }

    async updatePost(slug, {title, content, featuredImage, status}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,

                }
            )
        } catch (error) {
            console.log("Appwrite serive :: updatePost :: error", error);
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            
            )
            return true
        } catch (error) {
            console.log("Appwrite serive :: deletePost :: error", error);
            return false
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            
            )
        } catch (error) {
            if (error && (error.code === 404 || error.response?.status === 404)) {
                // Document not found (expected in some flows like slug uniqueness checks)
                return null;
            }
            console.warn("Appwrite service :: getPost :: unexpected error", error);
            return null;
        }
    }

    async documentExistsById(id){
        try {
            const result = await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                [Query.equal('$id', id)]
            );
            return (result?.total ?? 0) > 0;
        } catch (error) {
            console.warn("Appwrite service :: documentExistsById :: unexpected error", error);
            return false;
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries,
                

            )
        } catch (error) {
            console.log("Appwrite serive :: getPosts :: error", error);
            return false
        }
    }

    // file upload service

    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file,
                [
                    Permission.read(Role.any())
                ]
            )
        } catch (error) {
            console.log("Appwrite serive :: uploadFile :: error", error);
            return false
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite serive :: deleteFile :: error", error);
            return false
        }
    }

    getFilePreview(fileId){
        const url = this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileId
        );
        return typeof url === 'string' ? url : url?.href ?? String(url);
    }

    getFileView(fileId){
        const url = this.bucket.getFileView(
            conf.appwriteBucketId,
            fileId
        );
        return typeof url === 'string' ? url : url?.href ?? String(url);
    }

    async makeFilePublic(fileId){
        try {
            const file = await this.bucket.getFile(
                conf.appwriteBucketId,
                fileId
            );
            const name = (file && typeof file.name === 'string' && file.name.length > 0)
                ? file.name
                : String(fileId);
            const existingPermissions = Array.isArray(file?.permissions) ? file.permissions : [];
            const ensurePublicRead = Permission.read(Role.any());
            const nextPermissions = Array.from(new Set([ ...existingPermissions, ensurePublicRead ]));

            return await this.bucket.updateFile(
                conf.appwriteBucketId,
                fileId,
                name,
                nextPermissions
            );
        } catch (error) {
            console.log("Appwrite service :: makeFilePublic :: error", error);
            return false
        }
    }
}


const service = new Service()
export default service