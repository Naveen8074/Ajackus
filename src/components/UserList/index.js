import {Component} from 'react'
import axios from 'axios'
import UserForm from '../UserForm'
import './index.css'

const url='https://jsonplaceholder.typicode.com/users'
class UserList extends Component  {
    state = {posts:[], usertoEdit:null}

    componentDidMount(){
        this.fetchingData()
    }
    fetchingData = async () =>{
        try{
            const response = await axios.get(url);
            this.setState({posts: response.data})
        }
        catch(error){
            console.log('Error fetching data: ',error)
        }
    };

    onUpdatingUser = (updatedUser) => {
        this.setState((prevState)=>({
            posts: prevState.posts.map((user)=>(
                user.id === updatedUser.id ? updatedUser : user
            )),
            usertoEdit:null,
        }))
    }

    editIconOnclick = (everyItem) =>{
        this.setState({usertoEdit: everyItem})
    }

    onAddingUser = (newUser) =>{
        this.setState((prevState)=>({
            posts: [...prevState.posts ,newUser]
        }))
    }

    deleteIconOnclick = async (id) =>{
        try{
            await axios.delete(`${url}/${id}`)
            this.setState((prevState)=>({
                posts: prevState.posts.filter((user)=> user.id !== id)
            }))
        }
        catch(e){
            console.log("Failde to delete the User: ",e)
        }
    }

    render(){
        const {posts, usertoEdit} = this.state
        return(
            <div>
                <UserForm usertoEdit={usertoEdit} onAddingUser={this.onAddingUser} onUpdatingUser={this.onUpdatingUser} />
                <ul className='un-ordered-container'>
                    {posts.map(everyItem=>(
                        <li className='list-item' key={everyItem.id}>
                            <div>
                            <h2>{everyItem.name}</h2>
                            <p>{everyItem.username}</p>
                            <p>
                                {everyItem.email}
                            </p>
                        </div>
                            <div>
                            <button onClick={() => this.editIconOnclick(everyItem)} className='editButton'>Edit</button>
                            <button onClick={() => this.deleteIconOnclick(everyItem.id)} className='deleteButton'> Delete</button>
                          </div>
                        </li>
                    ))
                    }
                </ul>
            </div>
        )
    }
}

export default UserList