export function GET(){
    return Response.json({status: "Running..."});
}

export async function POST(request){
    const data = await request.json();
    return Response.json({messgae: "Task received...", task: data})
}