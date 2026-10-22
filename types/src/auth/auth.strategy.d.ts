export default AuthStrategy;
/**
 * Abstract class
 *
 * @class AuthStrategy
 */
declare class AuthStrategy {
    /**
     * @return any
     */
    createAuthHeaders(...args: any[]): void;
    /**
     * @return any
     */
    createQueryParams(...args: any[]): void;
}
