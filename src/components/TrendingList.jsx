import React, { useContext } from 'react'
import NewsContext from '../news/newsContext'
import { fetchNews } from '../news/newsService'

const TrendingList = () => {
  
    const { dispatch } = useContext(NewsContext)

    const getNews = async (topic) => {

        const data = await fetchNews(topic)
        dispatch({
            type: "GET_NEWS",
            payload: data
        })

    }

  
  
  
  
    return (
    <>
        <ul className='p-4 my-2 flex items-center justify-center wrap cursor-pointer'>
          <li className=' p-2 m-1 bg-teal-600 rounded-sm text-white text-center p- 0.5 hover:bg-emerald-600'>Sports News</li>
          <li className=' p-2 m-1 bg-teal-600 rounded-sm text-white text-center p- 0.5 hover:bg-emerald-600'>Political News</li>
          <li className=' p-2 m-1 bg-teal-600 rounded-sm text-white text-center p- 0.5 hover:bg-emerald-600'>Entertainment News</li>
          <li className=' p-2 m-1 bg-teal-600 rounded-sm text-white text-center p- 0.5 hover:bg-emerald-600'>Movies News</li>
          <li className=' p-2 m-1 bg-teal-600 rounded-sm text-white text-center p- 0.5 hover:bg-emerald-600'>Technology News</li>
            
        </ul>
    </>
  )
}

export default TrendingList
