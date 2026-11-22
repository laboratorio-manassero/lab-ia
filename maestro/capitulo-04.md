# Capítulo 4: Operador Multiplicador de Mellin y Simetría Analítica de $\xi(s)$

## 4.1 Operador Multiplicador de la Función $\xi$ Completada
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ la función entera completada de Riemann. Sobre el espacio de Hilbert $\mathcal{H}_{\mathbb{R}} = L^2(\mathbb{R}, d\gamma)$, definimos el operador multiplicador maximal $K: \mathcal{D}(K) \subset \mathcal{H}_{\mathbb{R}} \to \mathcal{H}_{\mathbb{R}}$ asociado a la restricción de $\xi(s)$ sobre la línea crítica $s = \frac{1}{2} + i\gamma$:
$$\mathcal{D}(K) = \left\{ g \in L^2(\mathbb{R}, d\gamma) \; \middle| \; \Phi(\gamma) g(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\},$$
$$(K g)(\gamma) := \Phi(\gamma) g(\gamma), \quad \text{donde } \Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right).$$

### Teorema 4.1 (Autoadjunticidad de $K$ y Carácter Real del Espectro Multiplicativo)
La función $\Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ toma valores puramente reales para todo $\gamma \in \mathbb{R}$. Consecuentemente, el operador multiplicador $K$ es un operador denso y autoadjunto sobre su dominio $\mathcal{D}(K)$, es decir, $K = K^*$.

#### Demostración
La función completada $\xi(s)$ es una función entera que satisface la ecuación funcional global de Riemann:
$$\xi(s) = \xi(1-s), \quad \forall s \in \mathbb{C}.$$
Evaluando la ecuación funcional sobre el eje de la línea crítica $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$:
$$\Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Por otra parte, dado que la expansión de Taylor de $\xi(s)$ en torno a $s = 1/2$ tiene coeficientes puramente reales, el principio de reflexión de Schwarz implica que:
$$\overline{\xi(s)} = \xi(\overline{s}), \quad \forall s \in \mathbb{C}.$$
Sustituyendo el punto $s = \frac{1}{2} + i\gamma$, se determina la relación para el conjugado complejo de $\Phi(\gamma)$:
$$\overline{\Phi(\gamma)} = \overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Combinando de manera directa ambas identidades analíticas:
$$\overline{\Phi(\gamma)} = \xi\left(\frac{1}{2} - i\gamma\right) = \Phi(\gamma), \quad \forall \gamma \in \mathbb{R}.$$
Por lo tanto, $\Phi(\gamma) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$. Puesto que $\Phi$ es una función continua a valores reales en $\mathbb{R}$, el operador multiplicación $K g = \Phi \cdot g$ satisface:
$$\langle Kg, h \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty \Phi(\gamma) g(\gamma) \overline{h(\gamma)} \, d\gamma = \int_{-\infty}^\infty g(\gamma) \overline{\Phi(\gamma) h(\gamma)} \, d\gamma = \langle g, Kh \rangle_{L^2(\mathbb{R})},$$
para todo $g, h \in \mathcal{D}(K)$. De la condición de multiplicador real continuo se concluye inequívocamente la clausura del operador y la igualdad formal de dominios $\mathcal{D}(K) = \mathcal{D}(K^*)$, estableciendo que $K = K^*$. ◼