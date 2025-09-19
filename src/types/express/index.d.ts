import { User } from "../../src/model/user.model";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}
