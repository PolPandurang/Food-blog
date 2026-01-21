const Recipe = require('../models/recipe');


const  getRecipes= async(req,res)=>{
try{
    const getRecipes = await Recipe.find({});
    if(!getRecipes){
         res.json({
        sucess:false,
        message:"therer is not any recipes",
    })
    }
    res.json(getRecipes)
}catch(error){
    res.json({
        message:"errror in getting all recipes"
    })
}
}

const getRecipe= async(req,res)=>{
   try{
    const id = req.params.id;

    const  getRecipe = await Recipe.findById({_id:id});
     res.json({
        sucess:true,
        data:getRecipe
    })
   }catch(error){
    res.json({
        sucess:false,
        message:"error getting recipe by id"
    })
   }
}

const addRecipe= async(req,res)=>{
   try{
     const {title,ingredients,instructions,time}=req.body;
    if(!title || !ingredients || !instructions || !time){
        return res.json({
            sucess:false,
            message:"fill the all required fields"
        })
    }

   const addRecipe = await Recipe.create({title,ingredients,instructions,time})
   res.json({
    sucess:true,
    data:addRecipe,
   })
   }catch(error){
    res.json({
        message:"error while adding recipe"
    })
   }
}

const editRecipe= async(req,res)=>{
  try{
     const {title,ingredients,instructions,time}=req.body;
   const id = req.params.id;
   const editRecipe = await Recipe.findByIdAndUpdate({_id:id},{title,ingredients,instructions,time})
   if(!editRecipe){
    return res.json({
        message:"recipe not found and not updated"
    })
   }
   res.json({
    sucess:true,
    data:editRecipe
   })
}catch(error){
    res.status(404).json({
        sucess:false,
        message:"error while updating recipe"
    })
}
}

const deleteRecipe= async(req,res)=>{
    try{
        const  id = req.params.id;
        const deleteRecipe = await Recipe.findByIdAndDelete({_id:id})
        if(!deleteRecipe){
            return res.json({
                message:"recepe not found to delete"
            })
        }
        res.json({
            sucess:true,
            data:deleteRecipe,
            message:"recipe deleted sucessfully",
        })
    }catch(error){
         res.json({
            sucess:false,
            message:"error while deleting the recipe",
        })
    }
}

module.exports = {getRecipes, getRecipe, addRecipe,editRecipe,deleteRecipe};