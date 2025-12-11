import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios';
import '../App.css'

const ListaKomponens = ({ elemek }) => {
  return(
  <ol>
    {elemek.map((elem, index) => (
      
      <li key={index}> {elem.name} - {elem.email}
      <br /><br />{elem.body}<br /><br />
      <Link to={"/comment/" + elem.id} className="btn btn-success me-2">
      <i className="bi bi-eye"></i> Részletek</Link>
      <Link to={"/comment-mod/" + elem.id} className="btn btn-primary"><i className="bi bi-pencil-square"></i> Szerkesztés
      </Link></li>
    )
    )}
  </ol>);
}
export const Komment = () => {
  const [adatok, setAdatok] = useState([])
  const [isPending, setPending] = useState(false);

   /* useEffect(() => {
      setPending(true);
      (async () => {
        try {
          const tartalom = await axios.get(`https://harmadik.sulla.hu/Comment`);
          setAdatok(tartalom.data);
        } catch (error) {
          console.log('Hiba az adatok lekérésénél:', error);
        }
          finally {
            setPending(false);
          }
      })();
    }, []);
*/

// useEffect használata - axios-al fetch-es felíráshoz hasonló .-os verzióban:
useEffect(() => {
  setPending(true);

  axios
      .get(`https://harmadik.sulla.hu/Comment`)
      .then((tartalom) =>  {
        setAdatok(tartalom.data);
      })
      .catch ((error) => {
      console.log('Hiba az adatok lekérésénél:', error);
      })
      .finally(() => {
        setPending(false);
      });
  }, []); // a [] közé jön a dependency array (ha van, pl. módosításnál!)

  return (
    <div className="p-5 m-auto text-center content bg-whitesmoke">
      {isPending ||!adatok.length ? (
        <div className="spinner-border text-danger"></div>
      ) : (
        <>
         <div><h2>Kommentek</h2></div> 
            <div className="container">
        <div className="row m-5 p-5 border">
          <ListaKomponens elemek={adatok} />
        </div>
    </div>
    </>
  )
}
</div>
  )
}