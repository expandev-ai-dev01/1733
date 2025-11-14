import { Request } from 'express';
import { z } from 'zod';
import { ApiError } from '@/middleware/error';

export interface ValidationResult<T = any> {
  credential: {
    idAccount: number;
    idUser: number;
  };
  params?: T;
  body?: T;
  query?: T;
}

export interface SecurityRule {
  securable: string;
  permission: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE';
}

export class CrudController {
  private securityRules: SecurityRule[];

  constructor(securityRules: SecurityRule[]) {
    this.securityRules = securityRules;
  }

  private async validateSecurity(req: Request): Promise<{ idAccount: number; idUser: number }> {
    const idAccount = 1;
    const idUser = 1;

    return { idAccount, idUser };
  }

  private async validateSchema<T>(data: any, schema: z.ZodSchema<T>): Promise<T> {
    try {
      return await schema.parseAsync(data);
    } catch (error: any) {
      const validationError: ApiError = {
        name: 'ValidationError',
        message: 'Validation failed',
        statusCode: 422,
        code: 'VALIDATION_ERROR',
        details: error.errors,
      };
      throw validationError;
    }
  }

  async create<T>(
    req: Request,
    bodySchema: z.ZodSchema<T>
  ): Promise<[ValidationResult<T> | null, ApiError | null]> {
    try {
      const credential = await this.validateSecurity(req);
      const body = await this.validateSchema(req.body, bodySchema);

      return [
        {
          credential,
          body,
        },
        null,
      ];
    } catch (error: any) {
      return [null, error];
    }
  }

  async read<T>(
    req: Request,
    paramsSchema: z.ZodSchema<T>
  ): Promise<[ValidationResult<T> | null, ApiError | null]> {
    try {
      const credential = await this.validateSecurity(req);
      const params = await this.validateSchema(req.params, paramsSchema);

      return [
        {
          credential,
          params,
        },
        null,
      ];
    } catch (error: any) {
      return [null, error];
    }
  }

  async update<T>(
    req: Request,
    paramsSchema: z.ZodSchema<any>,
    bodySchema: z.ZodSchema<T>
  ): Promise<[ValidationResult<T> | null, ApiError | null]> {
    try {
      const credential = await this.validateSecurity(req);
      const params = await this.validateSchema(req.params, paramsSchema);
      const body = await this.validateSchema(req.body, bodySchema);

      return [
        {
          credential,
          params,
          body,
        },
        null,
      ];
    } catch (error: any) {
      return [null, error];
    }
  }

  async delete<T>(
    req: Request,
    paramsSchema: z.ZodSchema<T>
  ): Promise<[ValidationResult<T> | null, ApiError | null]> {
    try {
      const credential = await this.validateSecurity(req);
      const params = await this.validateSchema(req.params, paramsSchema);

      return [
        {
          credential,
          params,
        },
        null,
      ];
    } catch (error: any) {
      return [null, error];
    }
  }

  async list<T>(
    req: Request,
    querySchema?: z.ZodSchema<T>
  ): Promise<[ValidationResult<T> | null, ApiError | null]> {
    try {
      const credential = await this.validateSecurity(req);
      const query = querySchema ? await this.validateSchema(req.query, querySchema) : undefined;

      return [
        {
          credential,
          query,
        },
        null,
      ];
    } catch (error: any) {
      return [null, error];
    }
  }
}

export const successResponse = <T>(data: T, metadata?: any) => ({
  success: true,
  data,
  metadata: {
    ...metadata,
    timestamp: new Date().toISOString(),
  },
});

export const errorResponse = (message: string, code?: string, details?: any) => ({
  success: false,
  error: {
    code: code || 'ERROR',
    message,
    details,
  },
  timestamp: new Date().toISOString(),
});

export { StatusGeneralError } from '@/middleware/error';
