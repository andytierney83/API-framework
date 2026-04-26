import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { config } from '../config/environment';

/**
 * API Client - the main way we talk to any API
 * Junior explanation: Instead of writing axios.get(...) everywhere,
 * we have one clean class that does all the HTTP requests.
 * It also logs what it sends and receives when you want to debug.
 */
export class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: config.baseUrl,
      timeout: 10000, // 10 seconds max wait
      headers: {
        'Content-Type': 'application/json',
        // If you need auth header globally, add it here later
      },
    });

    // Junior tip: These "interceptors" automatically print request/response when DEBUG=true
    this.client.interceptors.request.use((request) => {
      if (process.env.DEBUG === 'true') {
        console.log(`➡️  ${request.method?.toUpperCase()} ${request.url}`);
      }
      return request;
    });

    this.client.interceptors.response.use(
      (response) => {
        if (process.env.DEBUG === 'true') {
          console.log(`⬅️  ${response.status} ${response.config.url}`);
        }
        return response;
      },
      (error) => {
        console.error(`❌ API Error: ${error.message}`);
        return Promise.reject(error);
      }
    );
  }

  // GET request - used to fetch data
  async get<T>(url: string): Promise<AxiosResponse<T>> {
    return this.client.get<T>(url);
  }

  // POST request - used to create new data
  async post<T>(url: string, data: any): Promise<AxiosResponse<T>> {
    return this.client.post<T>(url, data);
  }

  // PUT request - used to update data
  async put<T>(url: string, data: any): Promise<AxiosResponse<T>> {
    return this.client.put<T>(url, data);
  }

  // DELETE request - used to remove data
  async delete<T>(url: string): Promise<AxiosResponse<T>> {
    return this.client.delete<T>(url);
  }
}

// Export one instance so every test can import the same client
export const api = new ApiClient();