import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios';
import '../App.css'

const ListaKomponens = ({ elem }) => {
  return(
      <li> {elem.name} - {elem.email}
      <br /><br />{elem.body}<br /><br />
      <Link to={"/comment-mod/" + elem.id} className="btn btn-primary"><i className="bi bi-pencil-square"></i> Szerkesztés
      </Link>&nbsp;&nbsp;&nbsp;
      <Link to="/" className="btn btn-warning"><i className="bi bi-backspace"></i> Vissza
      </Link><br /><br /></li>
    )
    };
export const Egykomment = () => {
  const [adat, setAdat] = useState([]);
  const params = useParams();
  const id = params.commentId;

    useEffect(() => {
       const fetchData = async () => { //=> ez változós verzió
       // (async () => { // ez az önindítós verzió
        try {
         const tartalom = await axios.get(`https://harmadik.sulla.hu/Comment/${id}`);
         setAdat(tartalom.data);
        } catch (error) {
          console.log('Hiba az adatok lekérésénél:', error);
        }
      //})(); // ez az önindítós verzió
}; fetchData(); //=> ez változós verzió
    }, [id]);

  return (
    <div className="container">
        <div className="row m-5 p-5 border">
          <ListaKomponens elem={adat} />
        </div>
    </div>
  )
}