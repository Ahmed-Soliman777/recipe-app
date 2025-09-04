import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Link, useSearchParams } from 'react-router'

export default function AllCategories() {
    const [searchParams] = useSearchParams()

    let category = searchParams.get('c')

    category = category ? category : 'beef'
    function getAllCategories() {
        return axios.get(`https://www.themealdb.com/api/json/v1/1/list.php?c=list`)
    }

    let { data, error, isLoading, isError } = useQuery({
        queryKey: ["AllCategories"],
        queryFn: getAllCategories,
        select: (data) => data.data.meals
    })

    // console.log(data);

    if (data) {
        return (
            <>
                <div className="flex flex-wrap gap-3 my-5 w-[90%]">
                    {data.map((meal) => <><Link className={`bg-amber-50 ${category == meal.strCategory ? `bg-amber-400` : 'bg-amber-50'} border-2 rounded-2xl p-2  text-black hover:bg-amber-400`} to={`?c=${meal.strCategory}`}>{meal.strCategory}</Link></>)}
                </div>
            </>
        )
    }

    if (isLoading) {
        return (<h1 className='text-center'>Loading...</h1>)
    }


    return (
        <div>

        </div>
    )
}
