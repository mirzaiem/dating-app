import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  ConnectedSocket,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../../common/guards/auth.guard";
import { WsJwtGuard } from "../../common/guards/ws-jwt.guard";

@WebSocketGateway({
  cors: { origin: "*" },
  namespace: "/messaging",
})
export class MessagesGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private users = new Map<string, string>(); // userId -> socketId

  handleConnection(socket: Socket) {
    const userId = socket.handshake.auth.userId;
    if (userId) {
      this.users.set(userId, socket.id);
      socket.join(`user:${userId}`);
      this.server.emit("online_status", { userId, online: true });
    }
  }

  handleDisconnect(socket: Socket) {
    const userId = socket.handshake.auth.userId;
    if (userId) {
      this.users.delete(userId);
      this.server.emit("online_status", { userId, online: false });
    }
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage("join_conversation")
  handleJoinConversation(@ConnectedSocket() socket: Socket, data: { conversationId: string }) {
    socket.join(`conversation:${data.conversationId}`);
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage("send_message")
  handleSendMessage(@ConnectedSocket() socket: Socket, data: any) {
    const conversationId = data.conversationId;
    this.server.to(`conversation:${conversationId}`).emit("new_message", data);
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage("typing")
  handleTyping(@ConnectedSocket() socket: Socket, data: { conversationId: string; userId: string; isTyping: boolean }) {
    socket.to(`conversation:${data.conversationId}`).emit("typing", data);
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage("read_receipt")
  handleReadReceipt(@ConnectedSocket() socket: Socket, data: { conversationId: string; userId: string; messageIds: string[] }) {
    socket.to(`conversation:${data.conversationId}`).emit("read_receipt", data);
  }

  isUserOnline(userId: string): boolean {
    return this.users.has(userId);
  }

  getSocketId(userId: string): string | undefined {
    return this.users.get(userId);
  }
}
