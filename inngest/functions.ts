import { inngest } from "./client";
import prisma from '@/lib/prisma'

// Inngest Funtions to save user data to neon database

export const syncUserCreation = inngest.createFunction(
    {id: 'sync-user-create'},
    {event: 'clerk/user.created'},
    async ({event}) => {
        const {data} = event
        await prisma.user.create({
            data: {
                id: data,
                email: data.email_addressess[0].email_address,
                name: `${data.first_name} ${data.last_name}`,
                image: data.image_url,
            }
        })
    }
)

// Inngest Function to update user data in Neon database
export const syncUserUpdation = inngest.createFunction(
    {id: 'sync-user-update'},
    {event: 'clerk/user.updated'},
    async ({ event }) => {
        const {data} = event
        await prisma.user.update({
            where: {id:data.id},
            data: {
                email: data.email_addressess[0].email_address,
                name: `${data.first_name} ${data.last_name}`,
                image: data.image_url,
            }
        })
    }
)

// Inngest Funtion to delete a user from Neon database

export const syncUserDeletion = inngest.createFunction(
    {id: 'sync-user-delete'},
    {event: 'clerk/user.deleted'},
    async ({ event }) => {
        const {data} = event
        await prisma.user.delete({
            where: {id:data.id}
        })
    }
)