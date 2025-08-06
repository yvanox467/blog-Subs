import { config } from 'dotenv'
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
config()
// ...existing code...
// const db_url = (): string => {
//     const db_username = process.env.USERNAME as string
//     const db_password = process.env.PASSWORD as string
//     return uri?.replace("<db_username>", db_username).replace("<db_password>", db_password) as string
// }



// export async function run() {
    
// ...existing code...
//        client.then(re => {
//            re.connection
//            console.log("connect suss")
//         }).catch(ca => {
//            console.log(ca)
//         })
   
// }
// run().catch(console.dir);

export const generateSlug = (title: string): string => {
    return title.replace(' ', '-')
}

export const hashPassword = async(password: string): Promise<string> => {
    return await bcrypt.hash(password,10)
}
export const isPasswordMatch = async(plainPassword: string, hashedPassword:string):Promise<boolean> => {
    const ismatch = await bcrypt.compare(plainPassword, hashedPassword)
    return ismatch
}
export const secretkey = process.env.JWT_SECRET || 'secret'

export const generateToken = ({ userId, email, role }: { userId: string, email: string, role: string }): string => {
    return jwt.sign({ userId, email, role }, secretkey, {
        expiresIn: '1hr'
    })
}

// Login - return access token how do we generate token jsonwebtokennpm i jsonwebtoken