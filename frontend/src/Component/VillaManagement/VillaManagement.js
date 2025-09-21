// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import VillaForm from "./VillaForm";
// import VillaList from "./VillaList";

// const VillasPage = () => {
//   const [villas, setVillas] = useState([]);

//   useEffect(() => {
//     const fetchVillas = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/villas");
//         setVillas(res.data);
//       } catch (err) {
//         console.error("❌ Fetch Error:", err.response?.data || err.message);
//       }
//     };
//     fetchVillas();
//   }, []);

//   const handleVillaAdded = (newVilla) => {
//     setVillas([...villas, newVilla]);
//   };

//   return (
//     <div className="p-6">
//       <VillaForm onVillaAdded={handleVillaAdded} />
//       <VillaList villas={villas} setVillas={setVillas} />
//     </div>
//   );
// };

// export default VillasPage;
