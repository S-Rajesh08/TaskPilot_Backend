const db = require("../Database/schema")
const normalizeEmail = (email) => email.trim().toLowerCase()
const normalizeCategory = (category) => category.trim().toLowerCase() === "carreer" ? "career" : category.trim().toLowerCase()


async function create_task(email,name,description,category,duedate,duetime)
{
    try{
         const userTasks=await db.findOne({email:normalizeEmail(email)})
    if(userTasks?.tasks.some((task) => task.name === name))
    {
         return {
        msg:"Task already found"
    }
    }
    const task={name,description,category:normalizeCategory(category),duedate,duetime}
    if(userTasks) {
        userTasks.tasks.push(task)
        await userTasks.save()
    } else {
        await db.create({email:normalizeEmail(email),tasks:[task]})
    }
    return {
        msg:"successfully created task"
    }
}
catch(err)
{
    return {
        err:err.message
    }
}
}


async function update_task_status(email,name,status)
{ try{
    const result=await db.updateOne({email:normalizeEmail(email),"tasks.name":name},{$set:{"tasks.$.status":status}})
    return result.matchedCount ? {msg:"Success"} : {msg:"Task not found"}
    }
catch(err)
{
    return {
        err:err.message
    }
}
}


async function change_category(email,name,category)
{ try{
    const result=await db.updateOne({email:normalizeEmail(email),"tasks.name":name},{$set:{"tasks.$.category":normalizeCategory(category)}})
    return result.matchedCount ? {msg:"Success"} : {msg:"Task not found"}
    }
catch(err)
{
    return {
        err:err.message
    }
}
}

async function change_duedate(email,name,duedate)
{
   try{
    const result=await db.updateOne({email:normalizeEmail(email),"tasks.name":name},{$set:{"tasks.$.duedate":duedate}})
    return result.matchedCount ? {msg:"Success"} : {msg:"Task not found"}
    }
catch(err)
{
    return {
        err:err.message
    }
}
}

async function get_tasks_by_category(email,category) {
    try {
        category=normalizeCategory(category)
        const userTasks=await db.findOne({email:normalizeEmail(email)}).lean()
        return {email:normalizeEmail(email),category,tasks:userTasks ? userTasks.tasks.filter((task) => task.category === category) : []}
    } catch(err) { return {err:err.message} }
}

async function get_all_tasks(email) {
    try {
        const userTasks=await db.findOne({email:normalizeEmail(email)}).lean()
        return {email:normalizeEmail(email),tasks:userTasks?.tasks || []}
    } catch(err) { return {err:err.message} }
}

async function get_categories(email) {
    try {
        const userTasks=await db.findOne({email:normalizeEmail(email)}).lean()
        return {email:normalizeEmail(email),categories:[...new Set((userTasks?.tasks || []).map((task) => task.category))]}
    } catch(err) { return {err:err.message} }
}

async function delete_task(email,name) {
    try {
        const result=await db.updateOne(
            {email:normalizeEmail(email),"tasks.name":name},
            {$pull:{tasks:{name}}}
        )
        return result.modifiedCount ? {msg:"Task deleted successfully"} : {msg:"Task not found"}
    } catch(err) { return {err:err.message} }
}

async function delete_tasks_by_category(email,category) {
    try {
        category=normalizeCategory(category)
        const result=await db.updateOne(
            {email:normalizeEmail(email),"tasks.category":category},
            {$pull:{tasks:{category}}}
        )
        return result.modifiedCount ? {msg:"Category tasks deleted successfully"} : {msg:"No tasks found in this category"}
    } catch(err) { return {err:err.message} }
}

module.exports={create_task,update_task_status,change_category,change_duedate,get_tasks_by_category,get_all_tasks,get_categories,delete_task,delete_tasks_by_category}
