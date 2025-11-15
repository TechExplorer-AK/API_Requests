import dotenv from 'dotenv'
dotenv.config()
export const testName = process.env.TEST_NAME || 'Default Test Name';
export const token=process.env.GITHUB_TOKEN
export const owner=process.env.OWNER