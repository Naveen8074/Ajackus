import React, {Component}from 'react'
import { v4 as uuid } from "uuid";
import axios from 'axios'
import './index.css'

class UserForm extends Component{
    state = {username:'',name:'',email:''}

    componentDidUpdate(prevProps){
        if(prevProps.usertoEdit !== this.props.usertoEdit && this.props.usertoEdit){
            const {id, name, username, email} = this.props.usertoEdit;
            this.setState({id, name, username, email})
        }
    }
    
    onHandleName=(e)=>{
        this.setState({name: e.target.value})
    }

    onHandleUsername=(e)=>{
        this.setState({username: e.target.value})
    }

    onHandleEmail=(e)=>{
        this.setState({email: e.target.value})
    }

     formSubmission= async (e)=>{
        e.preventDefault()
        const {name, username, email, id} = this.state
        const {onAddingUser, onUpdatingUser} = this.props

        if (!name.trim() || !username.trim() || !email.trim()) {
    alert("**All fields are required!");
    return;
  }

        if(id){
            try{
                const response = await axios.put(`https://jsonplaceholder.typicode.com/users/${id}`,{
                    id,
                    name,
                    username,
                    email,
                });
                this.props.onUpdatingUser(response.data);
            }
            catch(e){
                console.log('Error: ',e)
            }
        }
        else{
        const newUser = {
            id: id || uuid(),
            name,
            username,
            email
        }
            
        try{
             await axios.post('https://jsonplaceholder.typicode.com/users', newUser)
            onAddingUser(newUser)
            this.setState({name: '', username:'', email:''})
        }
        catch(e){
            console.log('Error adding user: ',e)
        }
        }
        this.setState({ id: "", name: "", username: "", email: "" });
    }

    render(){
        const {name, username, email} = this.state
        return (
            <div>
                <form onSubmit={this.formSubmission}>
                    <label>Enter Name: </label>
                    <input type='text' onChange={this.onHandleName} value={name} placeholder='Name' />
                    <label>Enter Username: </label>
                    <input type='text' onChange={this.onHandleUsername} value={username} placeholder='Username' />
                    <label>Enter Email: </label>
                    <input type='email' onChange={this.onHandleEmail} value={email} placeholder='Email' />
                    <button type="submit" className='add-user-button'>
                        {this.state.id ? 'Update User' : 'Add User' }
                    </button>
                </form>
            </div>
          )
    }
}

export default UserForm

