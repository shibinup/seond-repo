  const {docId} = useParams()
    const {doctors} = useContext(AppContext)
    const[doctor,setDoctor] = useState(null)
   const fetching= async() =>{
    const doctorInfo = await doctors.find(doc=>doc._id === docId)
    setDoctor(doctorInfo)
     }
     useEffect(()=>{
        fetching()
     },[docId,doctors])
     console.log(doctor)
    