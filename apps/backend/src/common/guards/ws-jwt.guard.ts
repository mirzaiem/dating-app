import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { Observable } from "rxjs";

@Injectable()
export class WsJwtGuard extends AuthGuard("jwt") {
  getRequest(context: ExecutionContext) {
    const client = context.switchToWs().getClient();
    return client.handshake;
  }

  handleRequest(err: any, user: any, info: any) {
    if (err || !user) {
      throw err || new UnauthorizedException({ code: "WS_UNAUTHORIZED", message: "WebSocket authentication required" });
    }
    return user;
  }
}
