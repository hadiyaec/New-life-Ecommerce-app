import { cookies } from 'next/headers'
import { headers } from 'next/headers'


export async function GET() {
 
  const data = [{
    id:1,
    title:'T-shirt'
  }];

    const cookieStore = await cookies()
    const token = cookieStore.get('authtoken');
    console.log("token",token,token?.value)
 
  return Response.json({ data })
}

export async function POST(request: Request) {
    const prod = await request.json();
    const data = [{
    id:1,
    title:'Kurtha',
    prod:prod
  }];
 
  return Response.json({ data })
}