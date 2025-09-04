import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useParams } from 'react-router'

export default function Details() {


  let { id } = useParams()
  // console.log(id);

  function getDetails() {
    return axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
  }

  let { data, isLoading } = useQuery({
    queryKey: ['meal', id],
    queryFn: getDetails,
    select: (data) => data?.data.meals[0]
  })

  // console.log(data);

  if (data) {
    return (
      <>
        <div className="">
          <h1 className='text-4xl font-bold'>{data.strMeal}</h1>
          <div className="flex flex-wrap my-5">
            <div className="md:w-[33.33%]">
              <img src={data.strMealThumb} className='w-full' alt="" />
            </div>
            <div className="md:w-[33.33%]">
              <p className="px-5">{data.strInstructions}</p>
            </div>
            <div className="md:w-[33.33%] px-5">
              <h3 className="border-b-4 border-gray-400 pb-2">Ingrediants</h3>
              <div className="bg-white p-5">
                  <li className='text-black my-2 list-none border-b-2 border-gray-400 flex justify-between'>
                    <h5 >{data.strIngredient1}</h5>
                    <span>{data.strMeasure1}</span>
                  </li>
                  <li className='text-black my-2 list-none border-b-2 border-gray-400 flex justify-between'>
                    <h5 >{data.strIngredient2}</h5>
                    <span>{data.strMeasure2}</span>
                  </li>
                  <li className='text-black my-2 list-none border-b-2 border-gray-400 flex justify-between'>
                    <h5 >{data.strIngredient3}</h5>
                    <span>{data.strMeasure3}</span>
                  </li>
                  <li className='text-black my-2 list-none border-b-2 border-gray-400 flex justify-between'>
                    <h5 >{data.strIngredient4}</h5>
                    <span>{data.strMeasure4}</span>
                  </li>
                  <li className='text-black my-2 list-none border-b-2 border-gray-400 flex justify-between'>
                    <h5 >{data.strIngredient5}</h5>
                    <span>{data.strMeasure5}</span>
                  </li>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <div>
      details
    </div>
  )
}
