
import Users from "../lib/userModel.js"

 const getCurrentUser = async (req,res)=>{
 try{
    // console.log(req.userEmail)
  const user= await Users.findOne({email:req?.userEmail?.email}).select("-password");
  // console.log('user info::',user)
  if(!user){
    return res.status(400).send({message:"user is not valid"})
  }
  res.status(200).send(user)
 }catch(error){
   return res.status(500).send({message:"getCurrent user error"})
 }
}

export default getCurrentUser;