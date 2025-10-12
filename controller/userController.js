
import upload_image_cloudinary from "../config/cloudinary.js";
import Channel from "../lib/ChannelModel.js";
import Users from "../lib/userModel.js"

const getCurrentUser = async (req, res) => {
  try {
    // console.log(req.userEmail)
    const user = await Users.findOne({ email: req?.userEmail?.email }).select("-password");
    // console.log('user info::',user)
    if (!user) {
      return res.status(400).send({ message: "user is not valid" })
    }
    res.status(200).send(user)
  } catch (error) {
    return res.status(500).send({ message: "getCurrent user error" })
  }
}

export default getCurrentUser;

export const createChannel = async (req, res) => {
  try {
    const { name, description, category } = req.body
    const userId = req.userId;
    const existingChannel = await Channel.findOne({ owner: userId })
    if (existingChannel) {
      return res.status(404).send({ message: "user already have a channel" })
    }
    const nameExists = await Channel.findOne({ name })
    if (nameExists) {
      return res.status(404).send({ message: "channel name already taken" })
    }
    let avatar
    let banner
    if (req.files?.avatar) {
      avatar = await upload_image_cloudinary(req.files.avatar[0].path)
    }
    if (req.files.banner) {
      banner = await upload_image_cloudinary(req.files.banner[0].path)
    }
    const channel = await Channel.create({
      name,
      description,
      category,
      avatar,
      banner,
      owner: userId
    })
    await Users.findByIdAndUpdate(userId, {
      channel: Channel._id,
      userName: name,
      photoUrl: avatar
    })
    return res.status(201).send(channel)
  } catch (err) {
    return res.status(500).send({ message: `Create Channel Error ${err}` })
  }
}

export const getChannelData = async (req, res) => {
  try {
    const userId = req.userId
    const Channel = await Channel.findOne({ owner: userId }).populate("owner")
    console.log("channels::", Channel)
    if (!Channel) {
      return res.status(404).send({ message: "Channel is not found" })
    }

    return res.status(200).send(Channel)
  } catch (err) {
    return res.status(500).send({ message: `Failed to get Channel error ${err}` })
  }
}

export const updateChannel = async (req, res) => {
  try {
    const { name, description, category } = req.body
    const userId = req.userId;
    const channel = await Channel.findOne({ owner: userId })
    if (!channel) {
      return res.status(404).send({ message: "channel in not found" })
    }
    if (name && name !== channel.name) {
      const nameExists = await Channel.findOne({ name })
      if(nameExists){
        return res.status(404).send({ message: "channel name already taken" })
      }
      channel.name = name
    }
    if(description !== undefined){
      channel.description = description
    }
    if(category !== undefined){
      channel.category = category
    }

    if(req.files?.avatar){
    const  avatar = await upload_image_cloudinary(req.files.avatar[0].path)
    channel.avatar = avatar
    }
    if(req.files?.banner){
    const banner = await upload_image_cloudinary(req.files.banner[0].path)
    channel.banner = banner
    }
    const updatedChannel = await channel.save()
    await Users.findByIdAndUpdate(userId, {
      userName: name || undefined,
      photoUrl:channel.avatar || undefined
    },{new:true})
    return res.status(200).send(updatedChannel)
  } catch (err) {
    return res.status(500).send({ message: `Update Channel Error ${err}` })
  }
}