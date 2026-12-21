import { PATH_TO_PROTO_FILES } from '@walkcat/contracts'

export const GRPC_CLIENTS = {
	AUTH_PACKAGE: {
		package: 'auth.v1',
		protoPath: PATH_TO_PROTO_FILES.AUTH,
		url: 'AUTH_GRPC_URL'
	},
	ACCOUNT_PACKAGE: {
		package: 'account.v1',
		protoPath: PATH_TO_PROTO_FILES.ACCOUNT,
		url: 'ACCOUNT_GRPC_URL'
	},
	USERS_PACKAGE: {
		package: 'users.v1',
		protoPath: PATH_TO_PROTO_FILES.USERS,
		url: 'USERS_GRPC_URL'
	}
} as const
