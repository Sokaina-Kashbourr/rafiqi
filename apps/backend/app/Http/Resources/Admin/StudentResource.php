<?php

namespace App\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StudentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'stream'=>$this->student?->stream?->name,
            'id'=>$this->id,
            'name'=>$this->name,
            'username'=> $this->username,
            'school_name'=>$this->student?->school_name,
            'phone_number'=>$this->student?->phone_number,
        ];
    }
}
