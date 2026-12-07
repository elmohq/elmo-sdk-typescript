import type { ConflictError, PaymentRequiredError } from './shared/conflict-error';
import type {
  ForbiddenError,
  InternalServerError,
  RateLimitError,
  UnauthorizedError,
} from './shared/error';
import type { Limit } from './shared/limit';
import type { NotFoundError } from './shared/not-found-error';
import type { Page } from './shared/page';
import type { Pagination } from './shared/pagination';
import type { ValidationError } from './shared/validation-error';

export type Brand = {
  aliases: Array<string>;
  /** The country prompts are asked from unless they set their own. Defaults to `US`. */
  country: string;
  createdAt: Date;
  /** Sampling cadence override in hours. Null means the plan cadence. */
  delayOverrideHours: number | null;
  /**
   * Brand domains. The first entry is the primary website; remaining entries are additional
   * domains.
   */
  domains: Array<string>;
  enabled: boolean;
  /** Models this brand is tracked on. Null means the deployment default. */
  enabledModels: Array<string> | null;
  /** User-supplied brand identifier (e.g. "acme") */
  id: string;
  /** The language prompts are written in unless they set their own. Defaults to `en`. */
  language: string;
  name: string;
  onboarded: boolean;
  /** The organization that owns this brand and is billed for it. */
  organizationId: string;
  updatedAt: Date;
};

export type BrandsList = {
  /**
   * Deprecated: read `data` instead. Kept while the one known consumer migrates, and removed in a
   * future release.
   *
   * @deprecated
   */
  brands: Array<Brand>;
  /** The items on this page. Read this rather than the named key below. */
  data: Array<Brand>;
  pagination: Pagination;
};

export type ListBrandsErrors = {
  /** Invalid request data */
  400: ValidationError;
  /** Authentication required */
  401: UnauthorizedError;
  /**
   * The key is valid but not permitted: a missing scope, an admin-only endpoint, or a write in
   * read-only (demo) mode.
   */
  403: ForbiddenError;
  /** Per-key rate limit exceeded. */
  429: RateLimitError;
  /** Internal server error */
  500: InternalServerError;
};

export type ListBrandsResponses = {
  /** Paginated list of brands */
  200: BrandsList;
};

export type CreateBrandErrors = {
  /** Invalid request data */
  400: ValidationError;
  /** Authentication required */
  401: UnauthorizedError;
  /** The organization has no active subscription. Cloud deployments only. */
  402: PaymentRequiredError;
  /**
   * The key is valid but not permitted: a missing scope, an admin-only endpoint, or a write in
   * read-only (demo) mode.
   */
  403: ForbiddenError;
  /** Resource not found */
  404: NotFoundError;
  /** Resource already exists */
  409: ConflictError;
  /** Per-key rate limit exceeded. */
  429: RateLimitError;
  /** Internal server error */
  500: InternalServerError;
};

export type CreateBrandResponses = {
  /** Brand created */
  201: Brand;
};

export type GetBrandErrors = {
  /** Authentication required */
  401: UnauthorizedError;
  /**
   * The key is valid but not permitted: a missing scope, an admin-only endpoint, or a write in
   * read-only (demo) mode.
   */
  403: ForbiddenError;
  /** Resource not found */
  404: NotFoundError;
  /** Per-key rate limit exceeded. */
  429: RateLimitError;
  /** Internal server error */
  500: InternalServerError;
};

export type GetBrandResponses = {
  /** Brand */
  200: Brand;
};

export type UpdateBrandErrors = {
  /** Invalid request data */
  400: ValidationError;
  /** Authentication required */
  401: UnauthorizedError;
  /** The organization has no active subscription. Cloud deployments only. */
  402: PaymentRequiredError;
  /**
   * The key is valid but not permitted: a missing scope, an admin-only endpoint, or a write in
   * read-only (demo) mode.
   */
  403: ForbiddenError;
  /** Resource not found */
  404: NotFoundError;
  /** Resource already exists */
  409: ConflictError;
  /** Per-key rate limit exceeded. */
  429: RateLimitError;
  /** Internal server error */
  500: InternalServerError;
};

export type UpdateBrandResponses = {
  /** Brand updated */
  200: Brand;
};

export type ListBrandsParams = {
  /**
   * Page number, 1-based. A value outside the range returns a 400.
   *
   * @default 1
   * @minimum 1
   * @maximum 9007199254740991
   */
  page?: Page;
  /**
   * Items per page. A value outside the range returns a 400.
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: Limit;
};

/**
 * Create a brand. Skips onboarding. The first entry in `domains` is treated as the brand's primary
 * website; the rest are stored as additional domains.
 */
export type CreateBrandParams = {
  /** @minLength 1 */
  id: string;
  /** @minLength 1 */
  name: string;
  /**
   * Brand domains. The first entry is the primary website; remaining entries are additional
   * domains.
   *
   * @minItems 1
   */
  domains: Array<string>;
  /** @maxItems 50 */
  aliases?: Array<string>;
  competitors?: Array<{
    /**
     * @default []
     * @maxItems 50
     */
    aliases?: Array<string>;
    /** @default [] */
    domains?: Array<string>;
    /** @minLength 1 */
    name: string;
  }>;
  prompts?: Array<{
    /** @default true */
    enabled?: boolean;
    /** @default [] */
    tags?: Array<string>;
    /** @minLength 1 */
    value: string;
  }>;
  /**
   * The country prompts are asked from unless they set their own. ISO 3166-1 alpha-2, from the
   * supported list in the countries and languages guide. Defaults to `US`.
   */
  country?: string;
  /**
   * The language prompts are written in unless they set their own. ISO 639-1, from the supported
   * list in the countries and languages guide. Defaults to `en`.
   */
  language?: string;
  /**
   * Organization to create the brand in.
   *
   * | | Omitted | Present |
   * | --- | --- | --- |
   * | **Organization key** | creates in the key's own organization | must name the key's own organization; any other value is a `400` |
   * | **Admin key** | provisions a new organization named after the brand id | creates in the named organization, which must already exist — `404` if it does not |
   *
   * An admin key omitting this field is currently the only way to create an organization over the
   * API.
   *
   * @minLength 1
   */
  organizationId?: string;
};

/**
 * Update brand-level fields. At least one field must be provided. Provided arrays replace the
 * stored values verbatim. When `domains` is provided, the first entry becomes the primary website
 * and the rest become additional domains. Prompts and competitors are managed via /prompts and
 * /competitors.
 */
export type UpdateBrandParams = {
  /** @minLength 1 */
  brandName?: string;
  /**
   * Brand domains. The first entry is the primary website; remaining entries are additional
   * domains.
   *
   * @minItems 1
   */
  domains?: Array<string>;
  /** @maxItems 50 */
  aliases?: Array<string>;
  /**
   * Whether the brand is sampled at all. **Modifiable only with an instance admin key**: setting it
   * with an organization key is a `403`, because disabling ends tracking silently while the plan
   * keeps being billed and no dashboard control does it at any role.
   */
  enabled?: boolean;
  /**
   * The brand's default country. ISO 3166-1 alpha-2 country, from the supported list in the
   * countries and languages guide. Changing it moves every prompt that sets none of its own.
   */
  country?: string;
  /**
   * The brand's default language. ISO 639-1 language, from the supported list in the countries and
   * languages guide. Changing it does not translate any prompt.
   */
  language?: string;
};
