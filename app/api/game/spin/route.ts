import {NextRequest,NextResponse} from "next/server";import {currentUser} from "@/lib/auth";import {getDb} from "@/lib/db";import {choosePrize,newReference} from "@/lib/game";import {ObjectId} from "mongodb";
export async function POST(req:NextRequest){const user=await currentUser();if(!user)return NextResponse.json({ok:false,message:"Please sign in first."},{status:401});if(user.role!=="player")return NextResponse.json({ok:false,message:"Not permitted."},{status:403});const {amount}=await req.json();if(![20,50,100,200,500,1000].includes(Number(amount)))return NextResponse.json({ok:false,message:"Choose a permitted spin amount."},{status:400});
const db=await getDb();const account=await db.collection("users").findOne({_id:new ObjectId(user.id)});if(!account||account.kycStatus!=="verified"||account.ageConfirmed!==true)return NextResponse.json({ok:false,message:"Complete age and identity verification before playing."},{status:403});
// Deliberately fail closed until game approval, funded prize pool, published odds and operator activation are configured.
const config=await db.collection("settings").findOne({key:"game"});
if(!config||config.enabled!==true||config.legalApproval!==true||config.prizePoolFunded!==true)return NextResponse.json({ok:false,message:"The game is currently in preview mode and is not accepting real-money spins."},{status:503});
const wallet=await db.collection("wallets").findOne({userId:user.id});if(!wallet||wallet.available<Number(amount)*100)return NextResponse.json({ok:false,message:"Insufficient cleared wallet balance."},{status:400});
const session=await db.client?.startSession?.(); // MongoDB transaction implementation is intentionally completed in deployment setup if cluster supports replica sets.
if(session)await session.endSession();
return NextResponse.json({ok:false,message:"Real-money play remains locked pending transactional wallet debit, game approval and audited prize-pool configuration."},{status:503});
}
