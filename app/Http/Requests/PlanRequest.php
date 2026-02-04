<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PlanRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $planId = $this->route('id'); // from route users/{id}

        return [
            'vendor_id' => ['required', 'integer'],
            'name' => ['required', 'string', 'max:255', Rule::unique('plans', 'name')->ignore($planId)],
            'price' => ['required', 'numeric'],
            'duration' => ['required', 'integer'],
            'duration_unit' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'features' => ['required', 'array'],
        ];
    }
}
