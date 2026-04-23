const mongoose = require("mongoose")
const Note = require("../models/noteSchema")
const logger = require("../utils/Logger")

//helper funcction
const isValid = (id)=> mongoose.Types.ObjectId.isValid(id)

// home page only
exports.home = (req,res)=>{
    res.render()



}

exports.addNotePage = (req,res)=>{
    res.render('noteApp/addNote',{title : "Add Note"})
}

exports.createNote = async(req,res)=>{
    try{
        await Note.create({...req.body,userId:req.session.userId})
        logger.info(`Note created by user : ${req.session.userId}`)
        res.redirect('/api/allNotes')
    }catch(err){
        logger.error(`Create note error ${err.message}`)
        res.render('noteApp/addNote',{
            title : "Add Note",
            error : "Failed to create a note"
        })
    }
}

exports.allnotes = async(req,res)=>{
    const payload = await Note.find({userId:req.session.userId}).lean()
    res.render('noteApp/allNotes',{
        title:'All notes',
        payload
    })
}


exports.singleNote = async(req,res)=>{
    if(!isValidId(req.params.id)) return res.redirect('/api/allNotes')
    const payload = await Note.find({userId:req.session.userId,_id: req.oarams.userId}).lean()
    if(!payload) return res.redirect('/api/allNotes')
    res.render('/noteApp/singleNote',{
        title:payload.noteName,
        payload
    })    
}

exports.editPage = async (req,res) =>{
    if(!isValid(req.params.id))
        return res.redirect('/api/allNotes')
    const payload = await Note.findOne({
        _id : req.params.id,
        userId : req.session.userId
    }).lean()
    if(!payload)
        return res.redirect('/api/allNotes')
        res.render('/noteApp/editNote',{
            title : "Edit Note",
            
        })
}