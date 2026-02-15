import db from '../../db/db.js';

export const getAllItems = () => {
    try {
        const pets = db?.pets;
        return pets;
    } catch (error) {
        console.error(error);
        throw new Error('Error fetching all items');
    }
}

export const getItem = id => {
    try {
        // Convert id to Number for comparison
        const pet = db?.pets.find(p => p.id === Number(id)); 
        return pet;
    } catch (error) {
        console.error(error);
        throw new Error('Error fetching item by id');
    }
}

export const createItem = petData => {
    try {
        const newPet = {
            id: db.pets.length + 1,
            ...petData
        };
        db.pets.push(newPet);
        return newPet;
    } catch (error) {
        console.error(error);
        throw new Error('Error creating item');
    }
}

export const updateItem = (id, petData) => {
    try {
        const numericId = Number(id); // Ensure numeric comparison
        const petIndex = db.pets.findIndex(p => p.id === numericId);
        
        if (petIndex === -1) {
            throw new Error('Item not found');
        } else {
            // Merge existing ID with new data to prevent ID loss
            db.pets[petIndex] = { id: numericId, ...petData };
            return db.pets[petIndex];
        }
    } catch (error) {
        console.error(error); // Added log for debugging
        throw new Error('Error updating item');
    }
}

export const deleteItem = id => {
    try {
        const numericId = Number(id); // Ensure numeric comparison
        const petIndex = db.pets.findIndex(p => p.id === numericId);

        if (petIndex === -1) throw new Error('Item not found');

        db.pets.splice(numericId - 1, 1); // Splice by index
        return db.pets;
    } catch (error) {
        console.error(error);
        throw new Error('Error deleting item');
    }
}