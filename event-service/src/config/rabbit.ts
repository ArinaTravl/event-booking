import amqp from "amqplib"

let channel: any

export const connectRabbit = async () =>
{
    const connection = await amqp.connect("amqp://rabbitmq")
    channel = await connection.createChannel()
    await channel.assertQueue("events")
}

export const sendEvent = (msg: any) =>
{
    channel.sendToQueue("events", Buffer.from(JSON.stringify(msg)))
}