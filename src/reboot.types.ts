export interface Server {
  id: string;
  name: string;
}

export interface RebootRequest {
  serverId: string;
  scheduledAt: string; // datetime local string
}
