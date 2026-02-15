import {getAllItems, getItem, createItem, updateItem, deleteItem} from '../models/pets.models.js';

export const getAllPets = (req, res) => {
    try {
        const response = getAllItems();
        res.status(200).json(response);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({message: 'Internal Server Error'});
    }
}

export const getPetById = (req, res) => {
    try {
        const id = req.params.id;
        const response = getItem(id);
        res.status(200).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({message: 'Internal Server Error'});
    }
}

export const createPet = (req, res) => {
    try {
        const petData = req.body;
        const response = createItem(petData);
        res.status(200).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({message: 'Internal Server Error'});
    }
}

export const updatePet = (req, res) => {
    try {
        const id = req.params.id;
        const petData = req.body;
        const response = updateItem(id, petData);
        res.status(200).json(response);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({message: 'Internal Server Error'});
    }
}

export const deletePet = (req, res) => {
    try {
        const id = req.params.id;
        const response = deleteItem(id);
        res.status(200).json(response);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({message: 'Internal Server Error'});
    }
}