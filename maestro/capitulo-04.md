# Capítulo 4: Operador Multiplicador de Riemann y Simetría Hermítica

## 4.1 Operador Multiplicador de Xi
### Definición 4.1 (Operador Multiplicador de la Función Xi)
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ la función entera completada de Riemann. Sobre el espacio espectral $L^2(\mathbb{R}, d\gamma)$ parametrizado por la línea crítica $s = \frac{1}{2} + i\gamma$, definimos el operador multiplicador $M_\xi: \mathcal{D}(M_\xi) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ con dominio denso
$$\mathcal{D}(M_\xi) = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \; \middle| \; \gamma \mapsto \xi\left(\frac{1}{2} + i\gamma\right) \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\},$$
dado por la acción puntual $(M_\xi \psi)(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right) \psi(\gamma)$ para casi todo $\gamma \in \mathbb{R}$.

## 4.2 Simetría del Operador de la Línea Crítica
### Lema 4.1 (Realidad y Autoadjunticidad del Multiplicador)
La función $\gamma \mapsto \xi\left(\frac{1}{2} + i\gamma\right)$ es estrictamente real para todo $\gamma \in \mathbb{R}$. En consecuencia, el operador multiplicador $M_\xi$ es un operador autoadjunto sobre su dominio $\mathcal{D}(M_\xi)$ en el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$.

#### Demostración
Consideramos la ecuación funcional global de Riemann para la función entera completada $\xi(s)$:
$$\xi(s) = \xi(1-s), \quad \forall s \in \mathbb{C}.$$
Evaluando sobre la parametrización de la línea crítica $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$, se deduce:
$$\xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Dado que $\xi(s)$ es una función entera que toma valores reales sobre el eje real $\mathbb{R} \subset \mathbb{C}$, el principio de reflexión de Schwarz garantiza que $\xi(\bar{s}) = \overline{\xi(s)}$ para todo $s \in \mathbb{C}$. Aplicando este principio a $s = \frac{1}{2} + i\gamma$, tenemos:
$$\xi\left(\frac{1}{2} - i\gamma\right) = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \overline{\xi\left(\frac{1}{2} + i\gamma\right)}.$$
Combinando ambas relaciones de simetría funcional, obtenemos la identidad exacta:
$$\xi\left(\frac{1}{2} + i\gamma\right) = \overline{\xi\left(\frac{1}{2} + i\gamma\right)}, \quad \forall \gamma \in \mathbb{R}.$$
Por lo tanto, $\xi\left(\frac{1}{2} + i\gamma\right) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$. Puesto que el operador multiplicador por una función medible de valor real p.c. sobre un espacio de medida arbitrario es autoadjunto, concluimos que $M_\xi = M_\xi^*$ en $L^2(\mathbb{R}, d\gamma)$. ◼