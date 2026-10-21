export const GET = async ( request : Request ) => {
    try{
        // city 가져오기
        // /api/weather?city=${encodeURIComponent(city)&lot={33.5}&}&apikey={apikey}
       const { searchParams } = new URL(request.url)
       const city =  searchParams.get('city')
       if(!city){
            return Response.json(
                {               
                    mesage : '도시를 입력하세요',
                 } ,
                {
                    status : 400,
                })
       }

       const apiKey = process.env.OPENWEATHER_API_KEY
       const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?
        q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=kr`)

        if(!res.ok){
            return Response.json(
                {
                    message : '날씨 정보를 받지 못했습니다'
                },
                {
                    status : 404
                }
        )
        }
        const data = await res.json()
        return Response.json(data)
    }catch{
          return Response.json({
            message : '날씨 요청중에 오류가 발생했습니다'
          },
          {
            status : 500
          }
        ) 
    }
}