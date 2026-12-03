import { useEffect, useState } from "react";
import "./Grid.css"
import { Link } from "react-router";


function Grid(){

    const[users, setUsers] = useState([]);
    useEffect(()=>{
        fetch("http://localhost:3000/api/user/all")
        .then((response)=> response.json())
        .then((data)=>{
            setUsers(data);
        })
        .catch((error)=>{
            console.log(error.message);
        })
    },[])

    //Apaga um usuário
    const deletar= (e)=>{
        if(window.confirm("Deseja excluir o usuário?")){
            ProcessarDelete(e);
            window.location.reload();
        }
    }

    async function ProcessarDelete(id) {
        await fetch(`http://localhost:3000/api/user/delete/${id}`, {
            method:"POST",
            headers:{ "Contect-type": "application/json; charset=UTF-8"},
        })
        .then((response)=> response.json())
        .catch((error)=>{
            console.log(error.message);
        });
    }

    return(
        <>
          <h2 class="titulo">Lista de Pessoas</h2>
   
    <div class="row">
        <div class="col-2">
            <Link to="/Inserir">Inseir</Link>
        </div>
        <div class="col-10"></div>
    </div>
        <div class="row cabecalho">
            <div class="col-2">    ID  </div>
            <div class="col-4">   Nome </div>
            <div class="col-2">   Idade </div>
             <div class="col-2">   Atualizar </div>
              <div class="col-2">   Apagar </div>
        </div>
  {
    users.map((user)=>{
            return( 
            <>
               <div class="row linha">
                <div class="col-2"> {user._id}  </div>
                <div class="col-4"> {user.name} </div>
                <div class="col-2">  {user.idade}  </div>
                 <div class="col-2"> <img src="../public/pencil.png" width={15}></img>   </div>
                <div class="col-2">   <img onClick={(e)=>deletar(user._id)} src="../public/trash.png" width={15}></img> </div>
                </div>
            </>   
         )     
    })
  }
       

        

        </>
    )
}

export default Grid;