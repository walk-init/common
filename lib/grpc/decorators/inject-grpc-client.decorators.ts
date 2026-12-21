import { Inject } from '@nestjs/common'

import { GRPC_CLIENT_PREFIX } from '../constants/grpc.constants'

export const InjectGrpcClient = (token: string): ParameterDecorator => {
	return Inject(`${GRPC_CLIENT_PREFIX}_${token}`)
}
