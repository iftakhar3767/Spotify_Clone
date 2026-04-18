const Music=require('../models/music.model');
const Album=require('../models/album.model');
const jwt=require('jsonwebtoken');
const {uploadImage}=require('../middlewares/cloudinary.middleware');



exports.createMusic=async(req,res)=>{
    try{

        const {title}=req.body;

        if(!req.file){
            return res.status(400).json({error:'File is required'});
        }

        const result=await uploadImage(req.file.path);

        const newMusic=new Music({
            url:result,
            title,
            artist:req.user.id,
        });

        await newMusic.save();

        res.status(201).json({message:'Music created successfully',music:newMusic});
    }  catch(error){
        console.error(error.message);
        res.status(500).json({error:'Internal server error'});
    }
}

exports.createAlbum=async(req,res)=>{
    try{
        const {title,musics}=req.body;
        
        await Album.create({
            title,
            musics,
            artist:req.user.id,
        });

        res.status(201).json({message:'Album created successfully',album:{title,musics,artist:req.user.id}});

    }
    catch(error){
        console.error(error);
        res.status(500).json({error:'Unauthorized'});
    }

 }

 exports.getAllMusics=async(req,res)=>{

   
    const allmusics=await Music.find().limit(2);
    res.status(200).json({
        message:'All musics fetched successfully',
        musics:allmusics,
    });


 }

 exports.getAlbums=async (req,res)=>{
    try{
        const albums=await Album.find().select("title artist");
        res.status(200).json({
            message:'All albums fetched successfully',
            albums,
        });
    }catch(error){
        console.error(error);
        res.status(500).json({error:'Internal server error'});
    }
 
 }

 exports.getAlbumbyId=async(req,res)=>{
    try{
        const album=await Album.findById(req.params.id);
        if(!album){
            return res.status(404).json({error:'Album not found'});
        }
        res.status(200).json({
            message:'Album fetched successfully',
            album,
        });
    }catch(error){
        res.status(500).json({error:'Internal server error'});
    }
 }