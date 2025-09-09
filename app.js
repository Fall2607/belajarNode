// npx sequelize-cli model:generate --name User --attributes firstName:string,lastName:string,email:string
// create table Users (id, firstName, lastName, email, createdAt, updatedAt)
// npx sequelize-cli model:generate --name Group --attributes name:string
// create table Groups (id, name, createdAt, updatedAt)
// npx sequelize-cli model:generate --name Contact --attributes name:string,phoneNumber:string,groupId:integer
// create table Contacts (id, name, phoneNumber, groupId, createdAt, updatedAt)