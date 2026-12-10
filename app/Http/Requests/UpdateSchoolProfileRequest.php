<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSchoolProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name_en' => ['required', 'string', 'max:255'],
            'name_bn' => ['required', 'string', 'max:255'],
            'brand_name_en' => ['nullable', 'string', 'max:100'],
            'brand_name_bn' => ['nullable', 'string', 'max:100'],
            'eiin_number' => ['required', 'integer'],
            'board_affiliation' => ['required', 'string', 'max:50'],
            'mpo_status' => ['boolean'],
            'established_year' => ['nullable', 'integer', 'min:1800', 'max:2100'],
            'address' => ['nullable', 'string', 'max:1000'],
            'phone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255'],
            'website' => ['nullable', 'url', 'max:255'],
            'headmaster_name_en' => ['nullable', 'string', 'max:255'],
            'headmaster_name_bn' => ['nullable', 'string', 'max:255'],
            'headmaster_speech' => ['nullable', 'string', 'max:10000'],
            'chairman_name_en' => ['nullable', 'string', 'max:255'],
            'chairman_name_bn' => ['nullable', 'string', 'max:255'],
            'chairman_speech' => ['nullable', 'string', 'max:10000'],
            'governing_body' => ['nullable', 'array'],
            'governing_body.*.name_en' => ['required', 'string', 'max:255'],
            'governing_body.*.name_bn' => ['nullable', 'string', 'max:255'],
            'governing_body.*.designation' => ['required', 'string', 'max:255'],
            'governing_body.*.qualification' => ['nullable', 'string', 'max:255'],
            'governing_body.*.phone' => ['nullable', 'string', 'max:30'],
            'hero_tagline' => ['nullable', 'string', 'max:255'],
            'about_en' => ['nullable', 'string', 'max:5000'],
            'about_bn' => ['nullable', 'string', 'max:5000'],
            'vision_en' => ['nullable', 'string', 'max:5000'],
            'vision_bn' => ['nullable', 'string', 'max:5000'],
            'mission_en' => ['nullable', 'string', 'max:5000'],
            'mission_bn' => ['nullable', 'string', 'max:5000'],
            'office_hours' => ['nullable', 'string', 'max:1000'],
            'contact_intro' => ['nullable', 'string', 'max:2000'],
            'footer_tagline' => ['nullable', 'string', 'max:255'],
            'admission_info' => ['nullable', 'string', 'max:10000'],
            'admission_guidelines' => ['nullable', 'string', 'max:10000'],
            'fee_notes' => ['nullable', 'string', 'max:5000'],
            'lab_facilities' => ['nullable', 'string', 'max:5000'],
            'school_facilities' => ['nullable', 'string', 'max:5000'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'remove_logo' => ['boolean'],
            'headmaster_photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'remove_headmaster_photo' => ['boolean'],
            'chairman_photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'remove_chairman_photo' => ['boolean'],
        ];
    }
}
