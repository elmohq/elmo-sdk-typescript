import type { ConflictError, PaymentRequiredError } from './shared/conflict-error';
import type {
  ForbiddenError,
  InternalServerError,
  RateLimitError,
  UnauthorizedError,
} from './shared/error';
import type { NotFoundError } from './shared/not-found-error';
import type { Page } from './shared/page';
import type { ValidationError } from './shared/validation-error';

export type Prompt = {
  /** Brand identifier this prompt belongs to */
  brandId: string;
  /** The country the prompt is asked from: its own, or the brand's where it sets none. */
  country: string;
  /** Timestamp when the prompt was created */
  createdAt: Date;
  /** Whether the prompt is currently enabled */
  enabled: boolean;
  /** Unique identifier for the prompt */
  id: string;
  /** The language the prompt is written in: its own, or the brand's where it sets none. */
  language: string;
  /**
   * Set on a variant: the prompt whose question this one asks in other words. Each variant is
   * tracked and billed as its own prompt. Null on a prompt that isn't a variant. Variants are one
   * level deep, and when a parent is disabled or deleted its oldest enabled variant becomes the
   * parent of the rest.
   */
  parentId: string | null;
  /** Models this prompt is tracked on grounded. Each entry spends one premium pairing. */
  premiumModels: Array<string>;
  /** Auto-computed system tags (e.g., 'branded', 'unbranded'). Read-only. */
  systemTags: Array<string>;
  /** User-defined tags for categorizing this prompt */
  tags: Array<string>;
  /** Timestamp when the prompt was last updated */
  updatedAt: Date;
  /** The actual prompt text */
  value: string;
};

export type ListPromptsErrors = {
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

export type ListPromptsResponses = {
  /** List of prompts */
  200: {
    /** The items on this page. Read this rather than the named key below. */
    data: Array<Prompt>;
    pagination: {
      limit: number;
      page: number;
      total: number;
      totalPages: number;
    };
    /**
     * Deprecated: read `data` instead. Kept while the one known consumer migrates, and removed in a
     * future release.
     *
     * @deprecated
     */
    prompts: Array<Prompt>;
  };
};

export type ListPromptsResponse = ListPromptsResponses[keyof ListPromptsResponses];

export type CreatePromptErrors = {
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
  /** Resource already exists */
  409: ConflictError;
  /** Per-key rate limit exceeded. */
  429: RateLimitError;
  /** Internal server error */
  500: InternalServerError;
};

export type CreatePromptResponses = {
  /** Prompt created successfully */
  201: Prompt;
};

export type DeletePromptErrors = {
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

export type DeletePromptResponses = {
  /** Prompt deleted (returns the deleted prompt) */
  200: Prompt & {
    /** Number of related prompt_runs rows deleted by the cascade. */
    deletedRunsCount: number;
  };
};

export type DeletePromptResponse = DeletePromptResponses[keyof DeletePromptResponses];

export type GetPromptErrors = {
  /** Invalid request data */
  400: ValidationError;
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

export type GetPromptResponses = {
  /** Prompt details */
  200: Prompt;
};

export type UpdatePromptErrors = {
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

export type UpdatePromptResponses = {
  /** Prompt updated successfully */
  200: Prompt;
};

export type ListPromptsParams = {
  /** Filter prompts by brand ID */
  brandId?: string;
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
   * @maximum 1000
   */
  limit?: number;
  /** Only prompts with this tracking state. */
  enabled?: boolean;
  /** Comma-separated tags. A prompt matches only if it carries all of them. */
  tags?: string;
  /** Only the variants of this prompt. */
  parentId?: string;
  /**
   * Comma-separated ISO 3166-1 alpha-2 country codes, e.g. `US,DE`. A prompt matches if it is asked
   * from any of them. A code outside the supported list is a `400`.
   */
  countries?: string;
  /**
   * Comma-separated ISO 639-1 language codes, e.g. `en,de`. A prompt matches if it is written in
   * any of them. A code outside the supported list is a `400`.
   */
  languages?: string;
  /** Case-insensitive substring match on prompt text. */
  q?: string;
};

export type CreatePromptParams = {
  /**
   * Brand identifier this prompt belongs to
   *
   * @minLength 1
   */
  brandId: string;
  /**
   * The prompt text
   *
   * @minLength 1
   */
  value: string;
  /** User-defined tags for categorizing this prompt */
  tags?: Array<string>;
  /**
   * The id of an existing prompt in the same brand, to add this prompt as a variant of it. Naming a
   * variant adds this one beside it, under the same parent.
   */
  parentId?: string;
  /**
   * Country to ask the prompt from. ISO 3166-1 alpha-2 country, from the supported list in the
   * countries and languages guide. Omit or send null to follow the brand. Each model uses it where
   * its provider accepts a country.
   */
  country?: string | null;
  /**
   * Language the prompt is written in. ISO 639-1 language, from the supported list in the countries
   * and languages guide. Omitted, it is detected from the text when that is clearly not the brand's
   * language; send null to follow the brand regardless. The text is sent as written; it is not
   * translated.
   */
  language?: string | null;
};

export type UpdatePromptParams = {
  /**
   * The prompt text
   *
   * @minLength 1
   */
  value?: string;
  /** Whether the prompt is enabled */
  enabled?: boolean;
  /** User-defined tags for categorizing this prompt */
  tags?: Array<string>;
  /** Replaces the prompt's grounded models. Checked against the organization's premium pool. */
  premiumModels?: Array<string>;
  /**
   * Makes the prompt a variant of another prompt in the same brand, taking its own variants with
   * it. Naming one of its own variants swaps the two. Null makes a variant stand on its own.
   */
  parentId?: string | null;
  /**
   * Country to ask the prompt from. ISO 3166-1 alpha-2 country, from the supported list in the
   * countries and languages guide. Null follows the brand.
   */
  country?: string | null;
  /**
   * Language the prompt is written in. ISO 639-1 language, from the supported list in the countries
   * and languages guide. Null follows the brand. Changing `value` never changes it. The text is not
   * translated.
   */
  language?: string | null;
};
