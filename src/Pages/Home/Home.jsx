import { useQuery } from '@tanstack/react-query'
import AllCategories from '../../Components/AllCategories'
import axios from 'axios';
import { Link, useSearchParams } from 'react-router';

export default function Home() {

    const [searchParams] = useSearchParams()

    let category = searchParams.get('c')

    category = category ? category : 'beef'

    // console.log(category);


    function allMeals() {
        return axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
    }

    const { data, isLoading } = useQuery({
        queryKey: ["allMeals", category],
        queryFn: allMeals,
        select: (data) => data?.data.meals
    })

    // console.log(data);


    // if (data) {
    //     return (
    //         <div className="">
    //             {data.map(meal)=>}
    //         </div>
    //     )
    // }

    if (isLoading) {
        return (
            <h1 className='text-center'>Loading...</h1>
        )
    }


    return (
        <>
            <h1 className='text-4xl font-bold'>Learn, Cook and eat your food</h1>
            <AllCategories />
            <div className="flex flex-wrap gap-y-9">
                {
                    data.map((meal) => <>
                        <div className="bg-white w-[25%] h-[70%]">
                            <div className=""><img src={meal.strMealThumb} alt="Meal Image" className='w-[130px] rounded-full' /><h4 className="text-black w-[70%]">{meal.strMeal}</h4><div className=""><Link to={`/meal/${meal.idMeal}`} className='bg-amber-300 rounded-2xl px-3 text-white'>View Meal</Link></div></div>

                        </div>
                    </>)
                }
            </div >
        </>
    )
}
