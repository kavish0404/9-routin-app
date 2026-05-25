import React from 'react'
import { useForm } from 'react-hook-form'

export default function Contact() {

  let {register,handleSubmit,formState}=useForm()

  function collectFromData(fromData)
  {
    console.log(fromData)
  }

  return (
    <div className='d-flex flex-column align-items-center'>
      <h1 className='text-danger '>Contact Us</h1>
      <form className='w-25 border border-primary p-5 rounded-5' onSubmit={handleSubmit(collectFromData)}>

        <div className="mb-3">
          <label for="Name" className="form-label">Name:</label>
          <input type="text" className="form-control" id="Name"
          {...register("username",
          {required:{value:true,message:"Name is required"},
          minLength:{value:3,message:"Min 3  Characters is required"},
          maxLength:{value:10,message:"Max 10 Characters is required"}})}/>

            <div className='text-danger'>{formState.errors?.username?.message}</div>

        </div>

        <div className="mb-3">
          <label for="age" className="form-label">Age:</label>
          <input type="Number" className="form-control" id="age"
          {...register("age",
          {required:{value:true,message:"Age is Required"},
          min:{value:18,message:"Min 18 age is required"},
          max:{value:35,message:"Max 35 is required"}})}/>
          <div className='text-danger'>{formState.errors?.age?.message}</div>
        </div>

        <div className='mb-3 mt-5'>
            <select className='form-select' id="city"
            {...register("city",{required:{value:true,message:"City required"}})}>
              <option value="">Select city</option>
              <option value="Thane">Thane</option>
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
            </select>

            <div className='text-danger'>{formState.errors?.city?.message}</div>
        </div>

        <div className='d-flex justify-content-between'>
          <div>
            <input type="radio"  id="male" className="fomr-check-input" value="male"
            {...register("gender",{required:{value:true,message:"Gender is required"}})}/>
            <label htmlFor="male" className='form-check-label ms-3'>Male </label>
            
          </div>
          <div><input type="radio"  id="female" className="fomr-check-input" value="female"
            {...register("gender",{required:{value:true,message:"Gender is required"}})}/>
            <label htmlFor="female" className='form-check-label ms-3'>Female </label>
          </div>
          
        </div>
        <div className='text-danger'>{formState.errors?.gender?.message}</div>

        <div className="mb-3">
          <label for="doj" className="form-label">Date of Joining</label>
          <input type="date" className="form-control" id="doj"
          {...register("doj",
          {required:{value:true,message:"doj is Required"}})}/>
          <div className='text-danger'>{formState.errors?.doj?.message}</div>
        </div>
 
  <button type="submit" className="btn btn-primary w-100 mt-4">Submit</button>
</form>
    </div>
  )
}
