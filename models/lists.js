import { db } from "../tools/db.js";

export function getLists() {
    return db.prepare("SELECT * FROM lists;").all();
}

export function getItems(listId) {
    return db.prepare("SELECT * FROM items WHERE listId=?").all(listId)
}