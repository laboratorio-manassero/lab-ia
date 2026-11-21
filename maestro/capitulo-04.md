# Capítulo 4: Espacio de Hilbert Ponderado Espectral y Operador de Transformación Zeta

## 4.1 Espacio de Hilbert Ponderado sobre la Línea Crítica
### Definición 4.1 (Espacio de Hilbert Ponderado $\mathcal{H}_{\xi}$)
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ la función entera completada de Riemann. Definimos el espacio de Hilbert ponderado sobre la línea crítica $\operatorname{Re}(s) = 1/2$, denotado por $\mathcal{H}_{\xi} = L^2(\mathbb{R}, w(\gamma) d\gamma)$, con función de peso estrictamente positiva $w(\gamma) = \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^{-2}$ en casi todo punto de $\mathbb{R}$, dotado del producto escalar:
$$\langle f, g \rangle_{\xi} = \int_{-\infty}^{\infty} f(\gamma) \overline{g(\gamma)} \, w(\gamma) \, d\gamma,$$
y norma asociada $\|f\|_{\xi} = \sqrt{\langle f, f \rangle_{\xi}}$ sobre el dominio de funciones medibles para las cuales $\|f\|_{\xi} < \infty$.

---

## 4.2 Isometría Espectral del Operador Perturbado
### Teorema 4.1 (Isometría Unitaria Espectral de Zeta)
Sea $V_\xi: \mathcal{H}_{\gamma} \to \mathcal{H}_{\xi}$ el operador de multiplicación definido por $(V_\xi f)(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma)$ sobre el espacio de Hilbert $\mathcal{H}_{\gamma} = L^2(\mathbb{R}, d\gamma)$. Entonces $V_\xi$ es un isomorfismo isométrico unitario entre $\mathcal{H}_{\gamma}$ y $\mathcal{H}_{\xi}$. Además, el operador conjugado $\tilde{D}_\xi = V_\xi M_\gamma V_\xi^{-1}$ coincide rigurosamente con el operador de multiplicación $M_\gamma$ en $\mathcal{D}(M_\gamma) \subset \mathcal{H}_{\xi}$, preservando su autoadjunticidad.

#### Demostración
Sea $f \in \mathcal{H}_{\gamma}$. Evaluando la norma del elemento transformado $V_\xi f$ en el espacio de Hilbert ponderado $\mathcal{H}_{\xi}$:
$$\|V_\xi f\|_{\xi}^2 = \int_{-\infty}^{\infty} \left| \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma) \right|^2 \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^{-2} d\gamma = \int_{-\infty}^{\infty} |f(\gamma)|^2 \, d\gamma = \|f\|_{\mathcal{H}_{\gamma}}^2.$$
La conservación exacta de la norma demuestra que $V_\xi$ es una isometría. Puesto que los ceros no triviales de $\xi(1/2 + i\gamma)$ forman un conjunto discreto de medida de Lebesgue nula sobre $\mathbb{R}$, el operador inverso $(V_\xi^{-1} g)(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)^{-1} g(\gamma)$ está bien definido casi en todas partes para $g \in \mathcal{H}_{\xi}$, garantizando que $V_\xi$ es un operador unitario sobreyectivo.

Para verificar la estructura del operador conjugado, sea $g \in \mathcal{D}(M_\gamma) \subset \mathcal{H}_{\xi}$. Aplicando la acción de los operadores $V_\xi^{-1}$, $M_\gamma$ y $V_\xi$ de manera consecutiva:
$$\left( V_\xi M_\gamma V_\xi^{-1} g \right)(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right) \left[ \gamma \left( \xi\left(\frac{1}{2} + i\gamma\right)^{-1} g(\gamma) \right) \right] = \gamma g(\gamma) = (M_\gamma g)(\gamma).$$
Se concluye que $\tilde{D}_\xi = M_\gamma$ sobre $\mathcal{D}(M_\gamma)$, demostrando que el operador transformado es autoadjunto con espectro puramente continuo $\sigma(\tilde{D}_\xi) = \mathbb{R}$. ◼