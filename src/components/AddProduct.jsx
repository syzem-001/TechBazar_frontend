import React from 'react'
import { useContext } from 'react'
import { CategContext } from '../context/CategoriesContext'
import { useForm } from 'react-hook-form'
import { UserContext } from '../context/UserContext'
import { Navigate, useNavigate } from 'react-router'
import { addProduct } from '../api'
import Swal from 'sweetalert2'
import { uploadImage } from '../convertToBase64'

export const AddProduct = () => {
    const {categories,conditions } = useContext(CategContext)
    const navigate = useNavigate()
    const {user,isLoggedIn}= useContext(UserContext)
    !isLoggedIn && navigate("/")
    categories && console.log(categories);

    conditions && console.log(conditions);
    
    const {register,handleSubmit,formState: { errors },reset} = useForm();

    const addNewProduct = async({images, ...data}) => {
        try {
            const image = images?.[0]
            if (!image) {
                throw new Error("Válassz ki egy képet!")
            }

            const uploadedImage = await uploadImage(image)
            const newProduct = {...data,uid:user.uid,images: uploadedImage}
            await addProduct(newProduct)
            Swal.fire({
                title: "Sikeres Publikálás!",
                text: "Hírdetésed elérhető!",
                icon: "success"
            });
        } catch (error) {
            console.log(error);
            Swal.fire({
                 icon: "error",
                title: "Jaj ne",
                text: ", valami félre ment? :(",
            });
        }
        
    }

  return (
    <div className=' flex flex-col justify-center items-center p-4 bg-sky-800 font-bold text-black'>
        <h1>Hírdetés Feladása</h1>
        
        <div>
            <form onSubmit={handleSubmit(addNewProduct)}>
                <fieldset className="fieldset">
                    <label className="label" htmlFor="name">Termék neve</label>
                    <input type="text" {...register('title', {required: "A termékneve kötelező"})} className='input bg-white'/>
                    {errors.title && <p className='text-sm text-red-600'>{errors.title.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <label className="label" htmlFor="name">Kategóriák</label>
                    <select className='select bg-white' {...register('categoria', {required: "Válassz kategóriát"})}>
                        <option value="">Válassz Kategóriát</option>
                        {categories && categories.map((obj) => <option key={obj.id} value={obj.id}>{obj.name}</option>)}

                    </select>
                    {errors.categoria && <p className='text-ms text-red-600'>{errors.categoria.message}</p>}
                </fieldset>


                <fieldset className="fieldset">
                    <label className="label" htmlFor="name">Állapot</label>
                    <select className='select bg-white' {...register('conditions', {required: "Válassz állapotát"})}>
                        <option value="">Válassz állapotot</option>
                        {conditions && conditions.map((obj) => <option key={obj.id} value={obj.id}>{obj.type}</option>)}

                    </select>
                    {errors.conditions && <p className='text-ms text-red-600'>{errors.conditions.message}</p>}
                </fieldset>



                <fieldset className="fieldset">
                    <label className="label" htmlFor="name">Termék Ára</label>
                    <input type="number" {...register('ar', {required: "Add meg a termék árát", min:{value:1,message:"Az ára legalább egy forint legyen"}})} className='input bg-white'/>
                    {errors.ar && <p className='text-ms text-red-600'>{errors.ar.message}</p>}
                </fieldset>


                <fieldset className="fieldset">
                    <label className="label" htmlFor="name">Termék Leírása</label>
                    <textarea {...register('desc', {required: "Add meg a termék leírását!",minLength:{value:10,message:"Leaglább 10 karakter!!"}})} className='textarea bg-white'></textarea>
                    {errors.desc && <p className='text-ms text-red-600'>{errors.desc.message}</p>}
                </fieldset>



                <fieldset className="fieldset">
                    <label className="label" htmlFor="name">Termék Képek</label>
                    <input
                        type='file'
                        accept='image/*'
                        className='border border-2 font-bold'
                        {...register('images', {required: "Válassz ki egy képet!"})}
                    />
                    {errors.images && <p className='text-ms text-red-600'>{errors.images.message}</p>}
                </fieldset>
                

                <div>
                    <button type="submit" className='btn btn-accent'>Hírdetés Leadása</button>
                    <button type="button" className='btn btn-error' onClick={()=> reset()}>Hírdetés Törlése</button>
                </div>
                
            </form>
        </div>

    </div>
  )
}
