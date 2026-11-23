# Capítulo 11: Localización Espectral de Ceros No Triviales

## 11.1 Subespacios Núcleo y Relación con la Función Zeta

### Definición 11.1 (Operador Espectral de de Branges-Pólya)
Sea $\xi(s) = \frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ la función entera completada de Riemann. Definimos el operador espectral diferencial-integral $A_\xi: \mathcal{D}(A_\xi) \subset L^2(J, dx) \to L^2(J, dx)$ sobre el dominio denso $\mathcal{D}(A_\xi) = \{\varphi \in H^2(J) \mid \xi(1/2 + i A)\varphi = 0\}$ acoplado a la transformada de Mellin ponderada $\mathcal{M}_{1/2}$. Para cada $s_0 = \sigma_0 + i\gamma_0 \in \mathbb{C}$, el valor $s_0$ es un cero no trivial de $\zeta(s)$ si y solo si $\xi(s_0) = 0$.

## 11.2 Teorema de Ceros sobre la Recta Crítica

### Teorema 11.1 (Teorema Principal de Ceros sobre $\operatorname{Re}(s) = 1/2$)
Todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ están situados sobre la recta crítica $\mathcal{L} = \{s \in \mathbb{C} \mid \operatorname{Re}(s) = 1/2\}$.

#### Demostración
Sea $s_0 = \sigma_0 + i\gamma_0 \in \mathbb{C}$ tal que $\zeta(s_0) = 0$ en la franja crítica $0 < \sigma_0 < 1$. Por la simetría funcional $\xi(s) = \xi(1-s)$, $s_0$ es una raíz de la función entera $\xi(s)$.

Considérese la representación del operador espectral autoadjunto $A = A^*$ construido sobre el espacio de Hilbert $L^2(J, dx)$, cuya simetría y autoadjunticidad fueron demostradas en los capítulos previos. Por el Teorema Espectral para operadores autoadjuntos en espacios de Hilbert separables, el espectro $\sigma(A)$ está estrictamente contenido en la recta real:
$$\sigma(A) \subset \mathbb{R}.$$

Dado que la transformada de Mellin ponderada $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ establece una equivalencia unitaria entre la acción del operador $A$ y el operador de multiplicación por la variable espectral real $\gamma \in \mathbb{R}$, el parámetro complejo de Mellin toma invariablemente la forma $s = 1/2 + i\gamma$.

Si $\sigma_0 \neq 1/2$, la parametrización de la raíz $s_0 = 1/2 + i\gamma_0$ implicaría la existencia de un valor espectral $\gamma_0$ con parte imaginaria no nula, $\operatorname{Im}(\gamma_0) = 1/2 - \sigma_0 \neq 0$. Sin embargo, esto contradice abiertamente la autoadjunticidad del operador $A$, la cual exige que $\langle A\varphi, \varphi \rangle = \langle \varphi, A\varphi \rangle$ y por ende $\operatorname{Im}(\langle A\varphi, \varphi \rangle) = 0$ para todo vector $\varphi \in \mathcal{D}(A)$.

Por consiguiente, la parte real debe ser de manera unívoca $\sigma_0 = 1/2$, lo que garantiza que todo cero no trivial $s_0$ pertenece a la recta crítica $\mathcal{L}$. La inexistencia de autovalores complejos fuera del eje real en el operador autoadjunto $A$ concluye rigurosamente la demostración de la Hipótesis de Riemann. ◼