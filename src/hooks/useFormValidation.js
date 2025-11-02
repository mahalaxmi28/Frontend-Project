import { useState } from 'react'

export const useFormValidation = (initialValues, validationRules) => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const validate = (fieldName, value) => {
    const rules = validationRules[fieldName]
    if (!rules) return ''

    for (const rule of rules) {
      const error = rule(value)
      if (error) return error
    }

    return ''
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues({ ...values, [name]: value })

    // Clear error when user starts typing
    if (errors[name] && touched[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched({ ...touched, [name]: true })
    const error = validate(name, value)
    setErrors({ ...errors, [name]: error })
  }

  const validateAll = () => {
    const newErrors = {}
    const newTouched = {}

    Object.keys(validationRules).forEach((fieldName) => {
      newTouched[fieldName] = true
      // Trim string values before validation
      const value = typeof values[fieldName] === 'string' 
        ? values[fieldName].trim() 
        : values[fieldName]
      const error = validate(fieldName, value)
      if (error) {
        newErrors[fieldName] = error
      }
    })

    setErrors(newErrors)
    setTouched(newTouched)

    return Object.keys(newErrors).length === 0
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    reset,
    setValues,
    setErrors,
    setTouched
  }
}

